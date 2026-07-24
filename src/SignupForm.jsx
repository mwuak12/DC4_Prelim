import {useState} from 'react';

function SignupForm() {
    const [username,setUsername] = useState('');
    const [email,setEmail] = useState('');
    const [agreed,setAgreed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!agreed) return;
        console.log({username, email});
    };
    return (
        <form onSubmit={handleSubmit}>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="username"/>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email"/>
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}/>
            <button type="submit">Sign in</button>
        </form>
    );
}

export default SignupForm