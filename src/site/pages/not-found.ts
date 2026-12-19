import { arrow } from "../layout";

export const notFound = () => `
<section class="nf wrap">
  <p class="lbl" data-fade="load">Error 404</p>
  <h1 class="h-giant" data-split="load">This page didn't <em>settle.</em></h1>
  <p class="pg-lede" data-fade="load">It doesn't exist, or it moved. Retrying is safe, but here's a better route.</p>
  <div class="hero-cta" data-fade="load"><a class="btn btn-ink magnetic" href="/">Back home ${arrow()}</a><a class="btn btn-line magnetic" href="/work/">See the work</a></div>
</section>`;
