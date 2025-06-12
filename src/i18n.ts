import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  en: {
    translation: {
      "Vite Logo": "vite logo",
      "React Logo": "react logo",
      "count": "count is",
      "edit": "Edit <1>src/App.tsx</1> and save to test HMR",
      "clickmore": " Click on the Vite and React logos to learn more",
    }
  },
  es: {
    translation: {
      "Vite Logo": "logo de vite",
      "React Logo": "logo de react",
      "count": "la cuenta es",
      "edit": "Edita <1>src/App.tsx</1> y guardalo para probar HMR",
      "clickmore": "Haga clic en los logotipos de Vite y React para obtener más información.",
    }
  },
  fr: {
    translation: {
      "Vite Logo": "logo du vite",
      "React Logo": "logo du react",
      "count": "le compte est",
      "edit": "Éditez <1>src/App.tsx</1> et enregistrez le fichier pour tester",
      "clickmore": "Cliquez sur les logos Vite et React pour en savoir plus",
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "fr", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;