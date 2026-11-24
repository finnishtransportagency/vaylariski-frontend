import i18next, { InitOptions, Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';
import app from './fi/app.json';
import mainMenu from './fi/mainMenu.json';
import saveAndLoadTab from './fi/saveAndLoadTab.json';
import saveTab from './fi/saveTab.json';
import loadTab from './fi/loadTab.json';
import types from './fi/types.json';
import resultsTab from './fi/resultsTab.json';
import tooltipRender from './fi/tooltipRender.json';
import riskParametersTab from './fi/riskParametersTab.json';
import bendTab from './fi/bendTab.json';
import boatTab from './fi/boatTab.json';
import channelTab from './fi/channelTab.json';
import multipliersTab from './fi/multipliersTab.json';
import riskTrafficLights from './fi/riskTrafficLights.json';
import browserStorage from './fi/browserStorage.json';
import customTable from './fi/customTable.json';
import customFilteredTable from './fi/customFilteredTable.json';
import customMap from './fi/customMap.json';
import customButton from './fi/customButton.json';
import backend from './fi/backend.json';
import values from './fi/values.json';
import customRange from './fi/customRange.json';

const resources: Resource = {
  fi: {
    app,
    mainMenu,
    saveAndLoadTab,
    saveTab,
    loadTab,
    types,
    resultsTab,
    tooltipRender,
    riskParametersTab,
    bendTab,
    boatTab,
    channelTab,
    multipliersTab,
    riskTrafficLights,
    browserStorage,
    customTable,
    customFilteredTable,
    customMap,
    customButton,
    backend,
    values,
    customRange,
  },
};

i18next.use(initReactI18next).init(
  {
    lng: 'fi',
    debug: true,
    ns: [
      'app',
      'mainMenu',
      'saveAndLoadTab',
      'saveTab',
      'loadTab',
      'types',
      'resultsTab',
      'tooltipRender',
      'riskParametersTab',
      'bendTab',
      'boatTab',
      'channelTab',
      'multipliersTab',
      'riskTrafficLights',
      'browserStorage',
      'customTable',
      'customFilteredTable',
      'customMap',
      'customButton',
      'backend',
      'values',
      'customRange',
    ],
    defaultNS: undefined,
    resources,
    interpolation: {
      escapeValue: false,
    },
  } as InitOptions,
  () => {
    i18next.services.formatter?.add('fi-date', (value: any, lng?: string) => {
      if (!(value instanceof Date) || lng !== 'fi') return '';
      return value.toLocaleString('fi-FI', { timeZone: 'Europe/Helsinki' });
    });
    console.log(`Localization initialized: ${i18next.t('app:header')}`);
  }
);

export default i18next;
