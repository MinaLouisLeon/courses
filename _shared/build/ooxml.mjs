// Post-processing for decks written by pptxgenjs (which cannot write transitions,
// animations or theme colours):
//   - theme colour scheme
//   - Morph transitions (with a Fade fallback for older PowerPoint / other apps)
//   - click-by-click entrance (fade) animations, per shape or per paragraph
import fs from "node:fs";
import JSZip from "jszip";
import { motion } from "../theme/tokens.mjs";

const NS_MC = "http://schemas.openxmlformats.org/markup-compatibility/2006";
const NS_P14 = "http://schemas.microsoft.com/office/powerpoint/2010/main";
const NS_P159 = "http://schemas.microsoft.com/office/powerpoint/2015/09/main";
const SLOTS = ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function themeXml(xml, name, colors) {
  const scheme = `<a:clrScheme name="${esc(name)}">` + SLOTS.map((k) => `<a:${k}><a:srgbClr val="${colors[k]}"/></a:${k}>`).join("") + "</a:clrScheme>";
  return xml.replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => scheme)
    .replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, (_, h) => `${h}${esc(name)}"`);
}

function transitionXml(t) {
  if (!t) return "";
  if (t.type === "morph") {
    const opt = t.option || "byObject";
    const dur = t.ms || motion.morphMs;
    return `<mc:AlternateContent xmlns:mc="${NS_MC}" xmlns:p14="${NS_P14}"><mc:Choice xmlns:p159="${NS_P159}" Requires="p159"><p:transition spd="slow" p14:dur="${dur}"><p159:morph option="${opt}"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>`;
  }
  return `<p:transition spd="med"><p:fade/></p:transition>`;
}

// Index shapes on a slide: name -> { id, isSp, paras: [indices of non-empty paragraphs] }
function indexShapes(xml) {
  const map = new Map();
  const re = /<p:(sp|pic|cxnSp)>([\s\S]*?)<\/p:\1>/g;
  let m;
  while ((m = re.exec(xml))) {
    const nv = m[2].match(/<p:cNvPr id="(\d+)" name="([^"]*)"/);
    if (!nv) continue;
    const paras = [];
    const body = m[2].match(/<p:txBody>([\s\S]*?)<\/p:txBody>/);
    if (body) {
      const ps = body[1].match(/<a:p>[\s\S]*?<\/a:p>|<a:p\/>/g) || [];
      ps.forEach((p, i) => { if (/<a:t>[^<]*\S[^<]*<\/a:t>/.test(p)) paras.push(i); });
    }
    map.set(nv[2].replace(/&amp;/g, "&"), { id: nv[1], isSp: m[1] === "sp", paras });
  }
  return map;
}

// clicks: [[{ name, para? } | { name, byPara: true }]]  -> <p:timing>
function timingXml(clicks, shapes, slideNo) {
  // Expand byPara entries into one click per paragraph.
  const expanded = [];
  for (const click of clicks) {
    const byPara = click.find((t) => t.byPara);
    if (byPara) {
      const sh = shapes.get(byPara.name);
      if (!sh) throw new Error(`slide ${slideNo}: no shape named "${byPara.name}" to animate`);
      for (const p of sh.paras) expanded.push([{ name: byPara.name, para: p }]);
    } else expanded.push(click);
  }
  if (!expanded.length) return "";

  let id = 3;
  const bld = new Map();
  const target = (t) => {
    const sh = shapes.get(t.name);
    if (!sh) throw new Error(`slide ${slideNo}: no shape named "${t.name}" to animate`);
    if (sh.isSp) bld.set(sh.id, t.para !== undefined ? "p" : bld.get(sh.id) || "whole");
    const tx = t.para !== undefined ? `<p:txEl><p:pRg st="${t.para}" end="${t.para}"/></p:txEl>` : "";
    return `<p:spTgt spid="${sh.id}">${tx}</p:spTgt>`;
  };

  const pars = expanded.map((click) => {
    const outer = id++, inner = id++;
    const effects = click.map((t, i) => {
      const tg = target(t);
      const e = id++, s = id++, f = id++;
      return `<p:par><p:cTn id="${e}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="${i === 0 ? "clickEffect" : "withEffect"}"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>`
        + `<p:set><p:cBhvr><p:cTn id="${s}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn><p:tgtEl>${tg}</p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`
        + `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${f}" dur="${motion.fadeMs}"/><p:tgtEl>${tg}</p:tgtEl></p:cBhvr></p:animEffect>`
        + `</p:childTnLst></p:cTn></p:par>`;
    }).join("");
    return `<p:par><p:cTn id="${outer}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="${inner}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${effects}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`;
  }).join("");

  const bldLst = [...bld].map(([spid, mode]) => mode === "p"
    ? `<p:bldP spid="${spid}" grpId="0" build="p"/>`
    : `<p:bldP spid="${spid}" grpId="0" animBg="1"/>`).join("");

  return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>`
    + `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${pars}</p:childTnLst></p:cTn>`
    + `<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>`
    + `<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>`
    + `</p:childTnLst></p:cTn></p:par></p:tnLst>${bldLst ? `<p:bldLst>${bldLst}</p:bldLst>` : ""}</p:timing>`;
}

// pptxgenjs writes an <a:pPr> before every run of a multi-run paragraph; only the first is valid
// (PowerPoint may offer to "repair" the file, and later ones turn the bullet off).
function fixParagraphs(xml) {
  return xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (whole, inner) => {
    let seen = false;
    const out = inner.replace(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/g, (pp) => (seen ? "" : ((seen = true), pp)));
    return `<a:p>${out}</a:p>`;
  });
}

// pptxgenjs cannot colour bullets: add <a:buClr> to every bulleted paragraph (per-shape colour, else the default).
function colourBullets(xml, perShape = {}, fallback) {
  return xml.replace(/<p:sp>([\s\S]*?)<\/p:sp>/g, (whole, inner) => {
    const name = (inner.match(/<p:cNvPr id="\d+" name="([^"]*)"/) || [])[1];
    const col = perShape[name] || fallback;
    if (!col || !inner.includes("<a:buSzPct")) return whole;
    return `<p:sp>${inner.replace(/<a:buSzPct/g, `<a:buClr><a:srgbClr val="${col}"/></a:buClr><a:buSzPct`)}</p:sp>`;
  });
}

// fx: array indexed by slide number (1-based) -> { transition, clicks }
export async function postProcess(file, { themeName, schemeColors, fx, bulletColor }) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const themePath = "ppt/theme/theme1.xml";
  zip.file(themePath, themeXml(await zip.file(themePath).async("string"), themeName, schemeColors));

  for (let n = 1; n < fx.length; n++) {
    const f = fx[n] || {};
    const path = `ppt/slides/slide${n}.xml`;
    const entry = zip.file(path);
    if (!entry) throw new Error(`missing ${path}`);
    let xml = colourBullets(fixParagraphs(await entry.async("string")), f.bullets, bulletColor);
    xml = xml.replace(/<p:transition[\s\S]*?(<\/p:transition>|\/>)/g, "").replace(/<p:timing>[\s\S]*?<\/p:timing>/g, "");
    const add = transitionXml(f.transition) + timingXml(f.clicks || [], indexShapes(xml), n);
    const at = xml.includes("<p:extLst>") && xml.lastIndexOf("<p:extLst>") > xml.lastIndexOf("</p:cSld>")
      ? xml.lastIndexOf("<p:extLst>") : xml.lastIndexOf("</p:sld>");
    xml = xml.slice(0, at) + add + xml.slice(at);
    zip.file(path, xml);
  }
  // Drop folder entries: they break opening the deck from some cloud services.
  for (const [n, f] of Object.entries(zip.files)) if (f.dir) delete zip.files[n]; // (zip.remove would delete the folder contents too)
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}
