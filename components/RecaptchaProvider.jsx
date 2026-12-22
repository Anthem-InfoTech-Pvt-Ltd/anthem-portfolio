// 'use client';

// import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

// export default function RecaptchaProvider({ children }) {
//   return (
//     <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA}>
//       {children}
//     </GoogleReCaptchaProvider>
//   );
// }


'use client';

import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

export default function RecaptchaProvider({ children }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA;
  // console.log('reCAPTCHA key:', siteKey);

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={siteKey}
      useEnterprise
      scriptProps={{
        onLoadCallbackName: 'onRecaptchaLoad',
        appendTo: 'head',
        async: true,
        defer: true,
      }}
    >
      {children}
    </GoogleReCaptchaProvider>
  );
}