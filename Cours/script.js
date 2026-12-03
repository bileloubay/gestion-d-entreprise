const email_construct = (email) =>{
    email.innerHTML = 
`<e-mail>
    <e-mail-sender>
        <sender-logo>
            ${email.getAttribute('sender-alias')[0]}
        </sender-logo>

        <sender-info>
            <sender-alias>
                ${email.getAttribute('sender-alias')}
            </sender-alias>
            <sender-acc>
                &lt;${email.getAttribute('sender-acc')}&gt;
            </sender-acc>
        </sender-info>
    </e-mail-sender>

    <e-mail-date>
        ${email.getAttribute('date')}
    </e-mail-date>

    <e-mail-subject>
        <div>Objet :</div>
        <div>${email.getAttribute('subject').replaceAll('\n', '<br>')}</div>
    </e-mail-subject>

    <e-mail-body>
        ${email.innerHTML}
    </e-mail-body>
</e-mail>`
}

document.querySelectorAll("e-mail-bloc").forEach(email => {
    email_construct(email)
});


const link_construct = (link) =>{
    link.innerHTML = 
`<access-link-arrow>&hookrightarrow;</access-link-arrow> <access-link-body onclick="window.location.href = '${link.getAttribute("link")}'">
    ${link.textContent} (${link.getAttribute("type")})
</access-link-body>`
}

document.querySelectorAll("access-link").forEach(link => {
    link_construct(link)
});

import {} from "./Js/flowchart.js";