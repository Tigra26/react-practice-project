import Product from "./Product";
import MailBox from "./MailBox";
import Book from "./Book";
import Alert from "./Alert";
import Button from "./Button";
import ClickCounter from "./ClickCounter";

export default function App() {
   const handleLoginClick = () => {
    console.log("Login clicked");
  };

  const handleFollowClick = () => {
    console.log("Follow clicked");
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log("Clicked!", event);
    console.log("Target:", event.currentTarget); // сам <button>
    
  };

  return (
    <>
      <h1>Best Sellers</h1>

      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />

      <Button variant="primary" text="Login" onClick={handleLoginClick} />

      <Button text="Click here!" onClick={handleClick}/>

      <MailBox
        username="Alena"
        messages={["Hello", "You have a new order", "Your delivery is ready"]}
      />
      <ClickCounter />

     

      <Book />
      <Button variant="secondary" text="Follow" onClick={handleFollowClick} />
      <ClickCounter />
      <Alert message="Would you like to browse our recommended products?" />
      <Alert
        type="success"
        message="Payment received, thank you for your purchase"
      />
      <Alert
        type="error"
        message="Payment received, thank you for your purchase"
      />

      
    </>
  );
}
