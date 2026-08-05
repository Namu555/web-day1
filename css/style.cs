*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

body{
    font-family:Arial, sans-serif;
}

nav{
    background:#2874f0;
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:15px 40px;
}

.logo h2{
    color:white;
}

.search{
    display:flex;
    width:45%;
}

.search input{
    width:100%;
    padding:10px;
    border:none;
    outline:none;
    font-size:16px;
}

.search button{
    padding:10px 20px;
    border:none;
    background:#ffe500;
    cursor:pointer;
}

.menu a{
    color:white;
    text-decoration:none;
    margin-left:25px;
    font-size:16px;
    font-weight:bold;
}

.menu a:hover{
    text-decoration:underline;
}