import Main from './components/Main.tsx';
import Navbar from './components/Navbar.tsx';
import { Fragment } from 'react';

export default function App() {
  return(
    <Fragment>
      <Navbar />
      <Main />
    </Fragment>
  );
}
