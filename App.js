import Hello from "./components/Hello"
import Greetings from "./components/Greetings"
import UserCard from "./components/UserCard"
import Course from "./components/Course"
import Booklist from "./components/Booklist"
import EmployeeTable from "./components/EmployeeTable"
import ImageCard from "./components/ImageCard"
import Products from "./components/Product"
import Quote from "./components/Quote"
import Footer from "./components/Footer"

function App() {
  const myBook = ["Geetanjali","Origin of Species","Animal Farm"]
  const employees = [
    { id: 1, name: "Dhwani", salary: 50000 },
    { id: 2, name: "Rachna", salary: 60000 },
    { id: 3, name: "Sneha", salary: 55000 },
  ]
  
  return (
  
    <div>
       <Hello />
       <Greetings name =" Dhwani"/>
       <UserCard name= "Dhwani" age="19" email="dp123@gmail.com"/>
       <UserCard name= "Rachna" age="18" email="rd123@gmail.com"/>
       <h2>📚 Courses</h2>
      <Course title="React JavaScrit" duration="8 weeks" />
      <Course title="MySQL" duration="7 weeks" />
      <Course title="DOTNET Technology" duration="6 weeks" />
       <Booklist books ={myBook}/>
       <EmployeeTable employees = {employees}/>
        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ImageCard
        name="Television" 
        price={30000} 
        image="https://upload.wikimedia.org//commons/7/7c/Flat_screen_TV.jpg"
      />
      <ImageCard 
        name="Washing Machine" 
        price={15000} 
        image="https://upload.wikimedia.org/wikipedia/commons/5/5e/Washing_machine_icon.png"
      />
      <ImageCard
        name="Air Conditioner" 
        price={25000} 
        image="https://upload.wikimedia.org/wikipedia/commons/3/3e/Air_conditioner_unit.jpg" 
      />
    </div>
       <Products name="Laptop" price={1000}/>
       <Products name="TV" price={600}/>
       <Products name="Washing Machine" price={300}/>

       <h2>🌸Quotes:</h2>
       <Quote 
        text="Enjoy the little things in life, for one day you may look back and realize they were the big things."
        author="Robert Breault" 
        textColor="deeppink" 
        authorColor="black" 
      />
       <Quote 
        text="Difficulties in life don’t come to destroy you, but to help you realize your hidden potential." 
        author="APJ ABDUL KALAM" 
        textColor="deeppink" 
        authorColor="black" 
      />
      <Footer year={2025}/>
    </div>
  );
};
export default App;

