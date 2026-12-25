# ShopLite API: course project starter

Session 4's API, ready to become your ShopLite's `api/` folder. See `../README.md` for the brief and the rubric.

```bash
npm install
cp .env.example .env         # set JWT_SECRET (32+ characters)
npm run seed                 # products from ../data/products.json, and the admin account
npm run dev                  # http://localhost:4000/api  ·  docs at /api/docs
npm test                     # 18 pass; the 4 in test/project.test.ts pass once part A is done
npm run test:jest            # the same tests in Jest  ·  npm run test:all runs both
```

`requests.http` has every route to try; `docs/DEPLOYMENT.md` explains the deployment (with `render.yaml` at your
repository's root).
