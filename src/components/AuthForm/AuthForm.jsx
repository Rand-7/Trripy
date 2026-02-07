import "./AuthForm.css";
import { Link } from "react-router-dom"; // استيراد Link

const AuthForm = (props) => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{props.title}</h1>
        <form>
          {props.children}
          <button type="submit" className="auth-btn">
            {props.btnText}
          </button>
        </form>
        
        {/* التعديل هنا: استخدام Link بدلاً من <a> */}
        {props.footerText && (
          <p className="auth-footer">
            {props.footerText} 
            <Link to={props.linkPath} className="auth-link">
               {props.linkText}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthForm;