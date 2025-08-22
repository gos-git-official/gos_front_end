function paragraph({ children, style }) {
  return <div style={styles.tile}>
                  <h4 style={styles.tileTitle}>Personality Development</h4>
                  <p style={styles.tileText}>
                   {children}
                  </p>
                </div>;
}