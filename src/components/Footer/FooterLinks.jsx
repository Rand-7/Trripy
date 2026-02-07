import './Footer.css'
const FooterLinks = (props) => {
  return (
    <div className='footer-links-col'>
      <h4>{props.title}</h4>
      {props.links.map((link,index)=>(
        <a  key={index} href="/">{link}</a>
      ))}
    </div>
  )
}

export default FooterLinks
