import type { Locale } from '@/lib/i18n/types'

export const LOCALE_STORAGE_KEY = 'bycode-locale'
export const LOCALE_COOKIE = 'bycode_locale'
export const LOCALE_MAX_AGE = 60 * 60 * 24 * 365

export const localeHome: Record<Locale, string> = {
  'pt-BR': '/',
  'en-US': '/en-us',
}

export const localePreferencePath: Record<Locale, string> = {
  'pt-BR': '/prefer/pt-br',
  'en-US': '/prefer/en-us',
}

export function preferLocaleScript(locale: Locale, destination: string) {
  const cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_MAX_AGE}; SameSite=Lax`
  return `(function(){try{localStorage.setItem(${JSON.stringify(LOCALE_STORAGE_KEY)},${JSON.stringify(locale)});document.cookie=${JSON.stringify(cookie)};}catch(e){}location.replace(${JSON.stringify(destination)}+location.hash);})();`
}

export const localeBootstrapScript = `(function(){
  var STORAGE_KEY=${JSON.stringify(LOCALE_STORAGE_KEY)};
  var COOKIE_NAME=${JSON.stringify(LOCALE_COOKIE)};
  function isCrawler(){
    return /googlebot|bingbot|duckduckbot|baiduspider|yandex|slurp|facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|discordbot|whatsapp|telegrambot|embedly|pinterestbot|redditbot|applebot|ia_archiver|semrush|ahrefs|mj12bot|petalbot|bytespider|gptbot|claudebot|amazonbot|ccbot|lighthouse|pagespeed|headlesschrome|chrome-lighthouse|google-inspectiontool|adsbot-google|storebot|mediapartners-google/i.test(navigator.userAgent||"");
  }
  function readCookie(){
    var parts=document.cookie?document.cookie.split("; "):[];
    var prefix=COOKIE_NAME+"=";
    for(var i=0;i<parts.length;i++){
      if(parts[i].indexOf(prefix)===0){
        var value=parts[i].slice(prefix.length);
        try{value=decodeURIComponent(value);}catch(e){}
        return value;
      }
    }
    return "";
  }
  function readSaved(){
    var cookie=readCookie();
    if(cookie==="pt-BR"||cookie==="en-US")return cookie;
    try{
      var stored=localStorage.getItem(STORAGE_KEY)||"";
      if(stored==="pt-BR"||stored==="en-US")return stored;
    }catch(e){}
    return "";
  }
  function browserLocale(){
    var list=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||""];
    for(var i=0;i<list.length;i++){
      var tag=String(list[i]||"").toLowerCase();
      if(tag.indexOf("pt")===0)return "pt-BR";
      if(tag.indexOf("en")===0)return "en-US";
    }
    return "pt-BR";
  }
  if(isCrawler())return;
  var path=(location.pathname||"/").replace(/\\/+$/,"")||"/";
  if(path!=="/"&&path!=="/en-us")return;
  var target=readSaved()||browserLocale();
  var current=path==="/en-us"?"en-US":"pt-BR";
  if(target===current)return;
  location.replace((target==="en-US"?"/en-us":"/")+location.hash);
})();`
