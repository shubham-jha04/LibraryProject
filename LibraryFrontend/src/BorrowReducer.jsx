const initial = {
    item:null,
}

function BorrowReducer(state=initial,action){
    if(action.type=='Borrow_Book'){
        return {
            ...state,
            item:action.payload
        }
    }
    return state;
}
export default BorrowReducer