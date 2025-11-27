import Label from './Label.jsx';
import Labelln from './Labelln.jsx';
import Button from './Button.jsx';
import InputText from './InputText.jsx';

function Login() {
  return (
    <>
      <Labelln texto="Login" />

      <Label texto="Usuário: " class="input-group label" />
      <InputText placeholder="user..." />
      <br />

      <Label texto="Senha: " class="input-group label" />
      <InputText placeholder="password..." />
      <br />

      <Button valor="Logar" />
    </>
  );
}

export default Login;
