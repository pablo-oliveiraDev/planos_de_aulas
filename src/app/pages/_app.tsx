// pages/_app.tsx

import type { AppProps } from 'next/app';
import { Provider } from 'react-redux';
import { store } from '../src/redux/store';
// import '../styles/globals.css'; // Se você tiver estilos globais

function MyApp({ Component, pageProps }: AppProps) {
  return (
    // Envolve a aplicação com o Provider do Redux
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;