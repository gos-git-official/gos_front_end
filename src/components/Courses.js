import React from 'react';

const CoursesComponent = () => {
  const styles = {
    container: {
      backgroundColor: '#ffffff',
      padding: '32px',
      fontFamily: 'Arial, sans-serif'
    },
    row: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '32px',
      marginBottom: '48px'
    },
    cardContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    cardImage: {
      width: '100%',
      height: '256px',
      borderRadius: '8px',
      overflow: 'hidden',
      marginBottom: '16px',
      objectFit: 'cover'
    },
    categoryTitle: {
      color: '#f97316',
      fontWeight: 'bold',
      fontSize: '18px',
      marginBottom: '16px'
    },
    button: {
      backgroundColor: '#3b82f6',
      color: 'white',
      padding: '12px 32px',
      borderRadius: '8px',
      fontWeight: '500',
      border: 'none',
      cursor: 'pointer',
      width: '160px',
      transition: 'background-color 0.3s'
    }
  };

  return (
    <div style={styles.container}>
      {/* First row with 3 categories */}
      <div style={styles.row}>
        {/* IT Category */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/it-image.jpg" 
            alt="IT Certifications" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>IT</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>

        {/* NON-IT Category */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/non-it-image.jpg" 
            alt="Non-IT Courses" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>NON - IT</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>

        {/* PHARMACEUTICAL Category */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/pharmaceutical-image.jpg" 
            alt="Pharmaceutical Courses" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>PHARMACEUTICAL</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>
      </div>

      {/* Second row with 3 categories */}
      <div style={styles.row}>
        {/* FINANCE Category */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/finance-image.jpg" 
            alt="Finance Courses" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>FINANCE</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>

        {/* Category 5 */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/category5-image.jpg" 
            alt="Category 5 Courses" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>CATEGORY 5</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>

        {/* Category 6 */}
        <div style={styles.cardContainer}>
          <img 
            src="path/to/category6-image.jpg" 
            alt="Category 6 Courses" 
            style={styles.cardImage}
          />
          <h3 style={styles.categoryTitle}>CATEGORY 6</h3>
          <button 
            style={styles.button} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            View Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoursesComponent;