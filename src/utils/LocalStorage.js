import { v4 as uuidv4 } from "uuid";

import settings from "../settings.json";

const {
  availableLanguages,
  defaultLanguage,
} = settings;

function loadLanguage() {
  let storedLanguage = localStorage.getItem("language");
  if(!storedLanguage) {
    const browserLanguage = (navigator.languages && navigator.languages[0]) || navigator.language || navigator.userLanguage;
    if(browserLanguage) {
      for(let [, value] of Object.entries(availableLanguages)) {
        if(value.value === browserLanguage) {
          storedLanguage = browserLanguage;
          break;
        }
      }

      if(!storedLanguage && browserLanguage.split("-").length > 1) {
        const part = browserLanguage.split("-")[0];
        for(let [, value] of Object.entries(availableLanguages)) {
          if(value.value === part) {
            storedLanguage = part;
            break;
          }
        }
      }
    }
  }

  return(storedLanguage || defaultLanguage);
}

function loadTraceId() {
  let traceId = localStorage.getItem("traceId");
  if(!traceId) {
    traceId = uuidv4();
    localStorage.setItem("traceId", traceId);
  }

  return traceId;
}

function loadDisclaimersState() {
  const disclaimersState = localStorage.getItem("disclaimersState");
  if (!disclaimersState) {
    localStorage.setItem("disclaimersState", true);
    return true;
  }

  return JSON.parse(disclaimersState);
}

export {
  loadLanguage,
  loadTraceId,
  loadDisclaimersState,
};
