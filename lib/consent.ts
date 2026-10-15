/** Consent state shared by the inline boot script and the visible consent controls. */
export const CONSENT_STORAGE_KEY = 'bk-consent-v1';
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
export const GOOGLE_TAG_MANAGER_ID = 'GTM-TB7WWZ2M';

export type ConsentRecord = {
  version: typeof CONSENT_VERSION;
  marketing: boolean;
  updatedAt: number;
};

const deniedConsent = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted',
};

const marketingConsent = {
  ...deniedConsent,
  ad_storage: 'granted',
  ad_user_data: 'granted',
};

/**
 * Runs before any third-party tag. Google Consent Mode v2 starts denied and the GTM container is
 * loaded only for a current, affirmative choice (basic consent mode). No request is sent to Google
 * when the visitor has not consented or has chosen only necessary storage.
 */
export const CONSENT_BOOT_SCRIPT = `(function(w,d){
var KEY=${JSON.stringify(CONSENT_STORAGE_KEY)},VERSION=${CONSENT_VERSION},MAX_AGE=${CONSENT_MAX_AGE_MS};
var DENIED=${JSON.stringify(deniedConsent)},MARKETING=${JSON.stringify(marketingConsent)};
w.dataLayer=w.dataLayer||[];
w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
w.gtag('consent','default',DENIED);
w.gtag('set','ads_data_redaction',true);
w.gtag('set','url_passthrough',false);
function loadGtm(){
  if(d.querySelector('script[data-bk-gtm]'))return;
  w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var s=d.createElement('script');s.async=true;s.dataset.bkGtm='true';
  s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(GOOGLE_TAG_MANAGER_ID)};
  d.head.appendChild(s);
}
w.__bkConsent={update:function(marketing){
  w.gtag('consent','update',marketing?MARKETING:DENIED);
  if(marketing)loadGtm();
},loadGtm:loadGtm};
try{
  var raw=w.localStorage.getItem(KEY);if(!raw)return;
  var saved=JSON.parse(raw);
  if(saved.version!==VERSION||typeof saved.updatedAt!=='number'||Date.now()-saved.updatedAt>MAX_AGE){w.localStorage.removeItem(KEY);return;}
  if(saved.marketing===true){w.gtag('consent','update',MARKETING);loadGtm();}
}catch(e){}
})(window,document);`;
