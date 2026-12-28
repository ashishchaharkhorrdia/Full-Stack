function Header(props, children) {

    let email = props.hinfo.email;
    let no = props.hinfo.no;
    let cname = props.cname;
    return (
        //while using two or tages we must need a single parent tag for our all tags in that comonent
        <div>
            {/* we are try to access the children of this component using props.children */}
            {props.children}


            {/* <div>Welcome to CyberNinjas</div>
            <div>AShish this side </div>
            <div>My email is {email}</div>
            <div>My contact number is {no}</div>
            <div>My company name is {cname}</div> */}
        </div>
    )
}
export default Header;