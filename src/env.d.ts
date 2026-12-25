declare namespace App {
  interface Locals {
    /** Set by the article page before the body renders. Read by Cite and Sources. */
    citations?: import('./lib/citations').Citations;
  }
}
