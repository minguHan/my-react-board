import React, { useState, useEffect } from 'react';
// 1. React Bootstrap 컴포넌트 임포트 (조건 1 충족) 
import { Container, Row, Col, Form, Button, ListGroup, InputGroup, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // 2. 초기 할 일 목록 생성 및 Local Storage 연동 (조건 2 충족) [cite: 8, 11, 33]
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('my-todos');
    // 초기 데이터: Learn Web, Get a job [cite: 24, 25]
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Learn Web', completed: false },
      { id: 2, text: 'Get a job', completed: false }
    ];
  });

  const [inputText, setInputText] = useState('');

  // Local Storage에 데이터 저장 
  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos));
  }, [todos]);

  // 할 일 추가 로직
  const handleAdd = () => {
    if (inputText.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputText, completed: false }]);
      setInputText('');
    }
  };

  // 할 일 삭제 로직 
  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 할 일 체크 시 스타일 변경 로직 (조건 3 충족) 
  const handleToggle = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              {/* 타이틀 [cite: 22, 27] */}
              <h2 className="text-center mb-4">Todo list</h2>
              
              {/* 입력부 [cite: 23, 28] */}
              <InputGroup className="mb-3">
                <Form.Control
                  placeholder="할일을 입력하세요"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <Button variant="primary" onClick={handleAdd}>추가</Button>
              </InputGroup>

              {/* 목록 출력부 [cite: 21] */}
              <ListGroup variant="flush">
{todos.map(todo => (
  <ListGroup.Item key={todo.id} className="d-flex justify-content-between align-items-center">
    <Form.Check 
      type="checkbox"
      checked={todo.completed}
      onChange={() => handleToggle(todo.id)}
      // 텍스트 부분에만 스타일을 적용합니다.
      label={
        <span style={{ 
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#adb5bd' : 'black' 
        }}>
          {todo.text}
        </span>
      }
    />
    <Button variant="danger" size="sm" onClick={() => handleDelete(todo.id)}>삭제</Button>
  </ListGroup.Item>
))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default App;