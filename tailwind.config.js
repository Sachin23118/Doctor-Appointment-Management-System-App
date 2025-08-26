import plugin from "eslint-plugin-react";

export default{
content:[
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
],
theme:{
    extends:{
        colors:{
            'primary':"#5f6FFF"
        },
        gridTemplateColumns:{
            'auto':'repeat(auto-fill,minmax(200px,1fr))'
        }
    },
},
plugin:[],
}