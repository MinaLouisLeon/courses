// The DOM: the browser's live tree of objects built from the HTML. JavaScript reads and changes it.
const log = document.getElementById("log");
const print = (...parts) => (log.textContent += parts.join(" ") + "\n");

print("document.title:", document.title);
print("document.body is", document.body.nodeName);

// Every tag becomes an element node; text becomes text nodes
const card = document.getElementById("lamp");
print("card.nodeName:", card.nodeName, "| nodeType:", card.nodeType, "(1 = element)");
print("card.children:", card.children.length, "elements");
print("card.childNodes:", card.childNodes.length, "nodes (whitespace between tags is text)");

// Moving around the tree
const heading = card.firstElementChild;
print("first child:", heading.nodeName, "→", heading.textContent);
print("next sibling:", heading.nextElementSibling.className);
print("parent of the card:", card.parentElement.nodeName);
print("closest main:", heading.closest("main").nodeName);

// The DOM is live: change it and the page changes at once
heading.textContent += " ✓";
print("changed the heading. Reload to undo: the HTML file itself never changes.");

// window is the global object in the browser; document is one of its properties
print("window.document === document:", window.document === document);
