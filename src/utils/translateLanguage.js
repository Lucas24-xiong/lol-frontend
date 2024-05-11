import { getTranslation } from '@miracleufo/react-g-translator';

const translateLanguage = async(text, fromLanguage, toLanguage) => {
    const textResult = await getTranslation(text, fromLanguage, toLanguage);
    return textResult
}

export default translateLanguage;



// let toLanguage = e.target.value;

// let app_node = document.querySelector('div#App')
// const page_node = app_node.querySelectorAll('*')

// // console.log(translateLanguage("speak chinese", oldLanguage, currentLanguage))
// return 
// page_node.forEach(item => {
//     if (item.childNodes.length == 1 && item.childNodes[0].nodeType == 3) {
//         if (!item.childNodes[0].nodeValue.startsWith("http")) {
//             item.innerText = translateLanguage(item.innerText, oldLanguage, currentLanguage)
//             console.log(translateLanguage(item.innerText, oldLanguage, currentLanguage))
//         }

//     } else if (item.childNodes.length == 0 && item.nodeName === "INPUT") {
//         // item.placeholder = (await translate(item.placeholder, {to: toLanguage, corsUrl})).text
//     } else if (item.childNodes.length > 1) {
//         item.childNodes.forEach(async node_item => {
//             // node_item
//             if (node_item.nodeType == 3) {
//                 // node_item.nodeValue =  (await translate(node_item.nodeValue, {to: toLanguage, corsUrl})).text
//             }
//         })
//     }
// })