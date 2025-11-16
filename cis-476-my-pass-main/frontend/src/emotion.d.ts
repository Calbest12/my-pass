import type * as React from 'react';

declare module '@emotion/react' {
  export namespace JSX {
    interface Element extends React.ReactElement {
      // Compatibility shim for Emotion JSX with React 19
      __brand?: 'EmotionJSX';
    }
  }
}
