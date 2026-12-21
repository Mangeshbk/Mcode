declare module '*.css';
declare module '*.module.css';

declare module 'react-native-call-detection' {
  export default class CallDetectorManager {
    constructor(
      callback: (event: string, phoneNumber?: string) => void,
      readPhoneState?: boolean,
      onPermissionDenied?: () => void,
      options?: {
        title?: string;
        message?: string;
      }
    );

    dispose(): void;
  }
}
