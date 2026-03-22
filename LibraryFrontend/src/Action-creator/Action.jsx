function LogInAction(sameData){
    return(dispatch)=>{
        dispatch({
            type:'LogIn_Info',
            payload:sameData
        })
    }
}
function LogOutAction(){
    return (dispatch) =>{
        dispatch({type:"LogOut"})
    };
}
function borrowBook(bookData){
    return(dispatch)=>{
        dispatch({
            type:'Borrow_Book',
            payload:bookData
        })
    }
}

function ManageAccount(){
    return(dispatch)=>{
        dispatch({
            type:'Manage_Account',
        })
    }
}
function AddBookToLib(newBook){
    return(dispatch)=>{
        dispatch({
            type:'Add_Book',
            payload:newBook
        })
    }
}
function AddAvailable(addAv){
    return(dispatch)=>{
        dispatch({
            type:'Available_Add',
            payload:addAv
        })
    }
}
export default {LogInAction,LogOutAction,borrowBook,ManageAccount,AddBookToLib,AddAvailable}