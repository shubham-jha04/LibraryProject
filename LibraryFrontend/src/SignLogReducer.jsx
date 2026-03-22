const initialData = {
  data: [{
    email:'shubhamjha@gmail.com',
    password:'1234'
  }],            
  loggedInUser: null,
  managerAccount:null
};

function SignLogReducer(state = initialData, action) {
  switch (action.type) {
    case 'LogIn_Info':
      return{
        ...state,
        loggedInUser:action.payload
      };
    case 'Manage_Account':
      return{
        ...state,
        managerAccount:action.payload
      }
    case'LogOut' :
      return{
          ...state,
          loggedInUser:null
      };

    default:
      return state;
  }
}

export default SignLogReducer;
