import { Button } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <div className="page state-screen">
      <h1>404: Lost in space</h1>
      <p>That page does not exist.</p>
      <Button to="/">Back to Home</Button>
    </div>
  );
}
