import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@12/dist/mermaid.esm.min.mjs';

mermaid.initialize({
    startOnLoad: true,
    themeVariables: {
        fontSize: '16px',
        fontFamily: 'sans-serif',
        fontWeight: '800',
    }
});

document.querySelectorAll("flowchart").forEach(flowchart => {
    const fcdir = flowchart.getAttribute("fcdir");
    let text = flowchart.textContent;
    
    text = text.trim().split(';');
    let nodes = text[0].split('\n').map(node => node.trim());
    const nodes_labels = nodes.map(node => node.substring(0, node.indexOf("[")))
    nodes = nodes.join('\n');
    // console.log(nodes_labels);

    text[1] = text[1].trim().split('\n')
    let links = ""
    let link_count = 0;
    // console.log(text);

    text[1].forEach(nodeline => {
        nodeline = nodeline.trim().split('-');
        nodeline[1] = nodeline[1].split(',');
        
        nodeline[1].forEach(nodestop =>{
            links += `${nodeline[0]} --> ${nodestop}\n`;
            link_count++;
        })
    });
    const links_enum = Array.from({length: link_count}, (_, i) => i)
    
        // console.log(text);
    
    flowchart.innerHTML = `
    flowchart ${fcdir}
    
    ${nodes}
    
    ${links}
    
    classDef classf fill:#32aea8,stroke:#06847e,stroke-width:3px,color:black,font-size:16px,font-weight:bold
    
    linkStyle ${links_enum} stroke:#06847e
    class ${nodes_labels} classf`;
    flowchart.classList.add("mermaid")
});


let text = `
                A[Définir le projet]
                B[Répartir les tâches]
                C[Mobiliser les équipes]
                D[Vérifier les résultats];
                A-B,C
                B-C
                C-D
`

const fcdir = "LR";
text = text.trim().split(';');
let nodes = text[0].split('\n').map(node => node.trim());
const nodes_labels = nodes.map(node => node.substring(0, node.indexOf("[")))
nodes = nodes.join('\n');
// console.log(nodes_labels);

text[1] = text[1].trim().split('\n')
let links = ""
let link_count = 0;
// console.log(text);

text[1].forEach(nodeline => {
    nodeline = nodeline.trim().split('-');
    nodeline[1] = nodeline[1].split(',');
    
    nodeline[1].forEach(nodestop =>{
        links += `${nodeline[0]} --> ${nodestop}\n`;
        link_count++;
    })
});

const links_enum = Array.from({length: link_count}, (_, i) => i)

// console.log(text);

const res = `
flowchart ${fcdir}

${nodes}

${links}

classDef classf fill:#32aea8,stroke:#06847e,stroke-width:3px,color:black,font-size:16px,font-weight:bold

linkStyle ${links_enum} stroke:#06847e
class ${nodes_labels} classf
`
console.log(res);

