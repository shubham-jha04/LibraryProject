import { combineReducers } from "redux";
import SignLogReducer from "./SignLogReducer";
import BookReducer from "./BookReducer";
import BorrowReducer from "./BorrowReducer";


const Reducer = combineReducers({
    infoLogReducer:SignLogReducer,
    bookReducer:BookReducer,
    borrowReducer:BorrowReducer,
});
export default Reducer