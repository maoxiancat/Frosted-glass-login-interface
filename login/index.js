var login = document.getElementById("login");
var changelogway = document.getElementById("changeLogWay")
var loginTitle1 = document.getElementById("loginTitle1")
var loginTitle2 = document.getElementById("loginTitle2")
var password = document.getElementById("password")
var inputpassword = document.getElementById("input-password")
var account1 = document.getElementById("account1")
var account2 = document.getElementById("account2")
var inputaccount = document.getElementById("input-account")

function handleKeyUp(event) {
    if (event.key === 'Enter') {
        getLog();
    }
}
inputAccount.addEventListener('keyup', handleKeyUp);
inputPassword.addEventListener('keyup', handleKeyUp);

function changeLogWay() {
    if (changelogway.innerText == "账号登录") {
        changelogway.innerText = "游客登录"
        reset()
        loginTitle2.classList.add("tochange11")
        account2.classList.add("tochange11")
        password.classList.add("tochange33")
        inputpassword.classList.add("tochange33")
        inputaccount.classList.add("tochange11")
        setTimeout(function() {
            inputaccount.placeholder = "请输入账号"
            inputaccount.classList.add("tochange22")
            loginTitle2.classList.add("disappear")
            loginTitle1.classList.remove("disappear")
            loginTitle1.classList.add("tochange22")
            account2.classList.add("disappear")
            account1.classList.remove("disappear")
            account1.classList.add("tochange22")
        }, 1500);
    } else {
        changelogway.innerText = "账号登录"
        reset()
        loginTitle1.classList.add("tochange11")
        account1.classList.add("tochange11")
        password.classList.add("tochange11")
        inputpassword.classList.add("tochange11")
        inputaccount.classList.add("tochange11")
        setTimeout(function() {
            inputaccount.placeholder = "请输入游客码"
            inputaccount.classList.add("tochange22")
            loginTitle1.classList.add("disappear")
            loginTitle2.classList.remove("disappear")
            loginTitle2.classList.add("tochange22")
            account1.classList.add("disappear")
            account2.classList.remove("disappear")
            account2.classList.add("tochange22")
        }, 1500);
    }
}

function reset() {
    loginTitle1.classList.remove("tochange11")
    loginTitle1.classList.remove("tochange22")
    loginTitle2.classList.remove("tochange11")
    loginTitle2.classList.remove("tochange22")
    account1.classList.remove("tochange11")
    account1.classList.remove("tochange22")
    account2.classList.remove("tochange11")
    account2.classList.remove("tochange22")
    password.classList.remove("tochange11")
    password.classList.remove("tochange33")
    inputpassword.classList.remove("tochange11")
    inputpassword.classList.remove("tochange33")
    inputaccount.classList.remove("tochange11")
    inputaccount.classList.remove("tochange22")
}