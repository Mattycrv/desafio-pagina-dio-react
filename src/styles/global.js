import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    body {
        margin: 0;
        padding: 0
        box-sizing: border-box;
        font-family: 'Roboto', sans-serif;
        background-color: #1E192C;
    }
        
    * {
        margin: 0;
        padding: 0
        box-sizing: border-box;
        
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
`;

export default GlobalStyle;
