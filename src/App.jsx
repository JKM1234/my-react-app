import './App.css';
import TestimonialSection from './components/TestimonialSection';
import testimonials from './Testimonials'; // lowercase import for data


function App() {

  return (
    <>
        <TestimonialSection testimonials={testimonials} />
    </>
  )
}

export default App
