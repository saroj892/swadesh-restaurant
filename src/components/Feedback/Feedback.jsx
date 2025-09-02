import React, { useState } from 'react';
import styles from './Feedback.module.css';

const Feedback = () => {
  const [overallRating, setOverallRating] = useState(0);
  const [foodRating, setFoodRating] = useState(0);
  const [comment, setComment] = useState('');
  const [messageBox, setMessageBox] = useState({ visible: false, message: '', type: '' });

  const handleOverallExperienceClick = (rating) => {
    setOverallRating(rating);
  };

  const handleFoodRatingClick = (rating) => {
    setFoodRating(rating);
  };

  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  const showMessageBox = (message, type) => {
    setMessageBox({ visible: true, message, type });
    setTimeout(() => {
      setMessageBox({ visible: false, message: '', type: '' });
    }, 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (overallRating === 0 || foodRating === 0 || comment.trim() === '') {
      showMessageBox('Please provide all feedback details.', 'error');
      return;
    }
    console.log({ overallRating, foodRating, comment });
    showMessageBox('Feedback submitted successfully!', 'success');
    setOverallRating(0);
    setFoodRating(0);
    setComment('');
  };

  const RatingStars = ({ selectedRating }) => {
    const emojis = ['😊', '😀', '😃', '😄', '😁'];
    return (
      <div className={styles.ratingRow}>
        {emojis.map((emoji, index) => (
          <span
            key={index}
            className={`${styles.emoji} ${selectedRating > index ? styles.activeEmoji : ''}`}
          >
            {emoji}
          </span>
        ))}
        <div className={styles.ratingBox}>{selectedRating}</div>
      </div>
    );
  };

  const SelectButton = ({ label, isSelected, onClick }) => (
    <button
      type="button"
      className={`${styles.selectButton} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.brand}>DAILY'S BITE</h1>
        <h2 className={styles.title}>Feedback</h2>

        <p className={styles.label}>How was your experience?</p>
        <div className={styles.centered}>
          <RatingStars selectedRating={overallRating} />
          

        </div>

        <p className={styles.label}>Overall experience</p>
        <div className={styles.buttonRow}>
          <SelectButton label="Poor" isSelected={overallRating === 1} onClick={() => handleOverallExperienceClick(1)} />
          <SelectButton label="Fair" isSelected={overallRating === 3} onClick={() => handleOverallExperienceClick(3)} />
          <SelectButton label="Excellent" isSelected={overallRating === 5} onClick={() => handleOverallExperienceClick(5)} />
        </div>
        <br />
        <div className={styles.centered}>
        <RatingStars selectedRating={foodRating} />
        </div>
        <p className={styles.label}>Food</p>
        <div className={styles.buttonRow}>
          <SelectButton label="Poor" isSelected={foodRating === 1} onClick={() => handleFoodRatingClick(1)} />
          <SelectButton label="Fair" isSelected={foodRating === 3} onClick={() => handleFoodRatingClick(3)} />
          <SelectButton label="Excellent" isSelected={foodRating === 5} onClick={() => handleFoodRatingClick(5)} />
        </div>

        <p className={styles.label}>Leave a comment...</p>
        <textarea
          className={styles.textarea}
          placeholder="Type your comment here..."
          value={comment}
          onChange={handleCommentChange}
        ></textarea>

        <button type="submit" className={styles.submitButton} onClick={handleSubmit}>
          Submit
        </button>
      </div>

      {messageBox.visible && (
        <div className={`${styles.toast} ${messageBox.type === 'success' ? styles.success : styles.error}`}>
          {messageBox.message}
        </div>
      )}
    </div>
  );
};

export default Feedback;
