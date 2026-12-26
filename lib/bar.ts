import { EARLY } from "./plans";
/** Runs before the page is drawn, so an offer bar someone closed never flashes back. */
export const HIDE_BAR = `try{if(localStorage.getItem("bar-closed")==="${EARLY.code}")document.documentElement.dataset.nobar=""}catch{}`;
