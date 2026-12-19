/* The logo intro (components/intro/IntroAnimation): played once per visit, and
   only when the visit starts on the home page. Plain module (no "use client"),
   so the root layout can put the script in <head>. */

export const INTRO_KEY = "backroads-intro-played";

/* Runs in <head> before the first paint: on a visit starting on the home page it
   shows the intro's opening frame (logo on dark) straight away, so the page
   doesn't appear and then vanish behind the intro once the scripts start */
export const introScript = `try{if(location.pathname==="/"&&sessionStorage.getItem("${INTRO_KEY}")!=="true")document.documentElement.setAttribute("data-intro","pending")}catch(e){}`;
