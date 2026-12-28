import './App.css';
import { data } from './data/blog';
import Header from './Header';
import { Button, Card, Container, Row } from 'react-bootstrap';

function App() {
  let hinfo = {
    email: "achahae@gmail.com",
    no: "1234567896"
  }
  return (
    <div className="App">
      <Header hinfo={hinfo} cname="CN" >
        <h1>ABCDEFGHIJKLMONPQRSTUVWXYZ</h1>
      </Header>
      <Container>
        <Row>
          {data.map((v, i) => {
            return <Item pitem={v} key={i} />
          })}

        </Row>
      </Container>

    </div>
  );
}

export default App;

function Item({ pitem }) {
  return (
    <div className="col-lg-3 mb-4">
      <Card>
        <Card.Body>
          <Card.Title>{pitem.title}</Card.Title>
          <Card.Text>
            {pitem.body}
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>



    </div>

  )
}