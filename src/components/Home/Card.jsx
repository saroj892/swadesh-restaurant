
import Styles from './Card.module.css'
import { useNavigate } from 'react-router-dom';
  
const Card = ({id,day,image, title,description,price}) => {
    const navigate =useNavigate();
  console.log("Card props:", { day, title, description, image });
  return (
    <>
    <div className={Styles.main}>
    <div className={Styles.card}>
      
        <img className={Styles.image} src={image} alt={title} />
        <div className={`${Styles.text} ${Styles.special}`}>
          <h2 className={Styles.day  }>{day}</h2>
        <h1 className={Styles.title}>{title}</h1>
        <p className={Styles.description}>{description}</p>
        <p className={Styles.price}>{price}</p>
        <button onClick={() => navigate(`/menu?itemId=${id}`)} className={Styles.button}>
                  Order Now
                </button>
        </div>
    </div>
    </div>
    </>
  )
}

export default Card