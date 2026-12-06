# Gate: v0.1

Gate is my personal portfolio based on Next.js, developed in 2022 and it's programmed to replace Kunst, the oldest version of my portfolio maded in 2020 during the pandemic.


## Development

Requires Node 24 (see `.nvmrc`).

```shell
nvm use
yarn install
yarn dev
```

## Deployment

The site is deployed on [Vercel](https://vercel.com) from the GitHub repository:

- Every push to `main` publishes https://thie.dev.
- Every other branch and pull request gets its own preview URL.

DNS is managed at OVH. Only the web records point to Vercel (`A` for `thie.dev` and `CNAME` for `www`); the mail records (Proton Mail `MX`, SPF, DKIM and DMARC) stay untouched.

The `Dockerfile` is kept as an alternative for self-hosting:

```shell
docker build -t gate .
docker run -p 3000:3000 gate
```
