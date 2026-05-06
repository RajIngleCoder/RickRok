import { useState } from 'react';
import './App.css';

// Import all question components
import Q1_HelloWorld       from './questions/Q1_HelloWorld';
import Q2_Name             from './questions/Q2_Name';
import Q3_DateTime         from './questions/Q3_DateTime';
import Q4_Heading          from './questions/Q4_Heading';
import Q5_Nested           from './questions/Q5_Nested';
import Q6_ParentChild      from './questions/Q6_ParentChild';
import Q7_StudentArray     from './questions/Q7_StudentArray';
import Q8_ColorsArray      from './questions/Q8_ColorsArray';
import Q9_Counter          from './questions/Q9_Counter';
import Q10_InputLog        from './questions/Q10_InputLog';
import Q11_ColorButton     from './questions/Q11_ColorButton';
import Q12_Form            from './questions/Q12_Form';
import Q13_DisableButton   from './questions/Q13_DisableButton';
import Q14_Dropdown        from './questions/Q14_Dropdown';
import Q15_AadharForm      from './questions/Q15_AadharForm';
import Q16_AadharValidation from './questions/Q16_AadharValidation';
import Q17_Lifecycle       from './questions/Q17_Lifecycle';
import Q18_Timer           from './questions/Q18_Timer';
import Q19_ToggleText      from './questions/Q19_ToggleText';
import QB1_TravelForm      from './questions/QB1_TravelForm';
import QB2_Events          from './questions/QB2_Events';

const questions = [
  { id: 'q1',  label: 'Q1: Hello World (h1 Tag)',                     component: <Q1_HelloWorld /> },
  { id: 'q2',  label: 'Q2: Paragraph with Name (JSX + Variable)',      component: <Q2_Name /> },
  { id: 'q3',  label: 'Q3: Current Date & Time (JSX Expression)',      component: <Q3_DateTime /> },
  { id: 'q4',  label: 'Q4: Simple Functional Component (Heading)',     component: <Q4_Heading /> },
  { id: 'q5',  label: 'Q5: Nested Functional Components',             component: <Q5_Nested /> },
  { id: 'q6',  label: 'Q6: Parent → Child Props (Name Prop)',          component: <Q6_ParentChild /> },
  { id: 'q7',  label: 'Q7: Student Array as Props (Map & Display)',    component: <Q7_StudentArray /> },
  { id: 'q8',  label: 'Q8: Colors Array as Props (List Items)',        component: <Q8_ColorsArray /> },
  { id: 'q9',  label: 'Q9: Counter with + / − Buttons (useState)',    component: <Q9_Counter /> },
  { id: 'q10', label: 'Q10: Input Logs Keystrokes (onChange)',         component: <Q10_InputLog /> },
  { id: 'q11', label: 'Q11: Button Changes Background Color (onClick)',component: <Q11_ColorButton /> },
  { id: 'q12', label: 'Q12: Form Alerts Name & Email (onSubmit)',      component: <Q12_Form /> },
  { id: 'q13', label: 'Q13: Button Disables After 3 Clicks (state)',   component: <Q13_DisableButton /> },
  { id: 'q14', label: 'Q14: Dropdown Updates State (onChange)',        component: <Q14_Dropdown /> },
  { id: 'q15', label: 'Q15: Aadhar Registration Form',                component: <Q15_AadharForm /> },
  { id: 'q16', label: 'Q16: Aadhar Form with Validation',             component: <Q16_AadharValidation /> },
  { id: 'q17', label: 'Q17: Functional Component Lifecycle (useEffect)',component: <Q17_Lifecycle /> },
  { id: 'q18', label: 'Q18: Timer — Seconds Elapsed (setInterval)',    component: <Q18_Timer /> },
  { id: 'q19', label: 'Q19: Toggle Paragraph Visibility (useState)',   component: <Q19_ToggleText /> },
  { id: 'qb1', label: '★ Bonus: Travel Booking Reservation Form',     component: <QB1_TravelForm /> },
  { id: 'qb2', label: '★ Bonus: Events @ IMCC (Array as Props)',       component: <QB2_Events /> },
];

function App() {
  const [activeId, setActiveId] = useState('q1');

  const active = questions.find((q) => q.id === activeId);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>React Assessment 3</h2>
          <p>Click a question to view it</p>
        </div>
        <nav className="sidebar-nav">
          {questions.map((q) => (
            <button
              key={q.id}
              className={`nav-item ${activeId === q.id ? 'active' : ''}`}
              onClick={() => setActiveId(q.id)}
            >
              {q.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="content">
        <div className="content-header">
          <span className="content-title">{active?.label}</span>
        </div>
        <div className="content-body">
          {active?.component}
        </div>
      </main>
    </div>
  );
}

export default App;
