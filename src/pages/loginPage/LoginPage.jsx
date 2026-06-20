import styles from "./LoginPage.module.css";

function LoginPage() {
  return (
    <div className={styles.container}>
      <form className={styles.formBlock}>
        <input className={styles.input} type="email" placeholder="E-mail" />
        <input
          className={styles.input}
          type="password"
          placeholder="Password"
        />
        <button className={styles.createBtn}>Create Profile</button>
      </form>
    </div>
  );
}

export default LoginPage;
