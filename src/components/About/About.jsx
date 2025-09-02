import React, { useState } from 'react';
import styles from './About.module.css';

const About = () => {
  const [showMore, setShowMore] = useState(false); // State to control visibility of extra content

  const toggleShowMore = () => {
    setShowMore(!showMore); // Toggle the state
  };

  return (
    <div className={styles.aboutPage}>
      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <div className={styles.aboutImagePlaceholder}>
            <img src="\Images\Burger.png" alt="Delicious food" style={{ width: '100%', height: '500px' }} />
          </div>
          <div className={styles.aboutText}>
            <h2>We Are Daily's Bite</h2>
            <p>
              Daily's Bite is more than just a restaurant; it's a culinary journey crafted with passion and dedication.
              We believe in bringing people together through the love of great food, creating memorable experiences
              with every bite. Our chefs meticulously prepare each dish using the freshest ingredients, ensuring
              a delightful and satisfying meal every time. From our juicy burgers to our crispy fries,
              we promise a taste that will keep you back for more. Our commitment extends beyond just food.
              We strive to create a warm and inviting atmosphere where friends and family can gather, relax, and enjoy good company.
            </p>

            {showMore && (
              <div className={styles.extraContent}>
                <p>
                  At Daily's Bite, we pride ourselves on sourcing local ingredients whenever possible, supporting
                  our community and ensuring the freshest flavors on your plate. Our menu is a carefully curated
                  selection, offering both classic favorites and innovative dishes designed to tantalize your taste buds.
                  We believe that dining out should be an enjoyable escape, a moment to savor, and our dedicated team
                  works tirelessly to provide impeccable service and a welcoming environment for every guest.
                </p>
                <p>
                  Whether you're joining us for a quick lunch, a family dinner, or a special celebration,
                  we are committed to making your visit to Daily's Bite truly exceptional. We look forward to serving you!
                </p>
              </div>
            )}

            <button
              className={styles.readMoreBtn}
              onClick={toggleShowMore} // Add onClick handler
            >
              {showMore ? 'Read Less' : 'Read More'} {/* Change button text based on state */}
            </button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.teamSection}>
        <h2>Our Team</h2>
        <div className={styles.teamMembers}>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person1.jpeg" alt="Dev Kumar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /></div>
            <p className={styles.memberName}>Dev Kumar</p>
            <p className={styles.memberPost}>General Manager</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
             <img src="\Images\Person2.jpeg" alt="Kushal" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> 
            </div>
            <p className={styles.memberName}>Kushal Adhikari</p>
            <p className={styles.memberPost}>Restaurant Manager</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person3.jpeg" alt="Mukesh" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            <p className={styles.memberName}>Mukesh Singh</p>
            <p className={styles.memberPost}>Marketing Head</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person4.jpeg" alt="Ravi" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            <p className={styles.memberName}>Ravi Jaiswal</p>
            <p className={styles.memberPost}>Head Chef</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person5.jpeg" alt="Gaurav" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            <p className={styles.memberName}>Gaurav Jha</p>
            <p className={styles.memberPost}>Customer Relations</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person6.jpeg" alt="Rohit" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            <p className={styles.memberName}>Rohit Kumar</p>
            <p className={styles.memberPost}>Kitchen Supervisor</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person8.jpeg" alt="Aditi" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            <p className={styles.memberName}>Aditi Thapa</p>
            <p className={styles.memberPost}>Event Coordinator</p>
          </div>
          <div className={styles.teamMember}>
            <div className={styles.memberPhoto}>
              <img src="\Images\Person7.jpeg" alt="AArav" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> 
            </div>
            <p className={styles.memberName}>Aarav Sharma</p>
            <p className={styles.memberPost}>Supply Chain Manager</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;