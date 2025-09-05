const main = document.getElementById("main-container")
const certificate = document.getElementById("certificate")
const resume = document.getElementById("resume-btn")
const social = document.getElementById("social")

certificate.addEventListener("change",function(){
    main.innerHTML = ""
    if(this.value !== "Certificate"){
        const pdf_viewer = document.createElement("embed")
        pdf_viewer.setAttribute("type","application/pdf")
        switch(this.value){
            case "d3js-dv":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\d3js_DataViz_Certificate.pdf")
            break
            case "blender-dv":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\blender_DataViz_Certificate.pdf")
            break
            case "mpl-dv":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\matplotlib_DataViz_Certificate.pdf")
            break
            case "ds-ba-stats":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\ds_ba_Statistics_Certificate.pdf")
            break
            case "excel":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\excel_Certificate.pdf")
            break
            case "urban":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\python_UrbanAnalytics_Certificate.pdf")
            break
            case "rs-ga-funda":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\rs_ga_fundamentals_Certificate.pdf")
            break
            case "basic-finance":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\basicFinance_Certificate.pdf")
            break
            case "aerospace-funda":
                pdf_viewer.setAttribute("src","Media\\PDF\\Certificates\\aerospace_fundamentals_Certificate.pdf")
            break
        }
        main.appendChild(pdf_viewer)
    }
})

resume.addEventListener("click",function(){
    main.innerHTML = ""
    const pdf_viewer = document.createElement("embed")
    pdf_viewer.setAttribute("type","application/pdf")
    pdf_viewer.setAttribute("src","Media\\PDF\\Resume\\Gaurav_Resume_Print_v4_1.pdf")
    main.appendChild(pdf_viewer)
})

social.addEventListener("change",function(){
    if(social.value !== "Social"){
        switch(social.value){
            case "github":
                window.open("https://github.com/gaurav0203", "_blank")
            break
            case "linkedin":
                window.open("https://linkedin.com/in/gaurav-mehta-9b6362242", "_blank")
            break
            case "leetcode":
                window.open("https://leetcode.com/u/grvm/", "_blank")
            break
        }
    }
    social.value = "Social"
})