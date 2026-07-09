/**
 * ==========================================
 * ScholarSync Charts Module
 * frontend/js/charts.js
 * ==========================================
 */

import api from "./api.js";
import UI from "./ui.js";

let studentChart = null;
let courseChart = null;
let branchChart = null;

/* ==========================================
   COLORS
========================================== */

const COLORS = [
    "#5B5FEF",
    "#8B5CF6",
    "#06B6D4",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#EC4899",
    "#6366F1"
];

/* ==========================================
   Dashboard Analytics
========================================== */

export async function loadCharts() {

    try {

        UI.showLoader();

        const analytics = await api.get("/dashboard/analytics");

        renderStudentChart(analytics.studentGrowth);

        renderCourseChart(analytics.courseDistribution);

        renderBranchChart(analytics.branchDistribution);

    }

    catch(error){

        console.error(error);

        UI.toast(
            "Unable to load analytics",
            "error"
        );

    }

    finally{

        UI.hideLoader();

    }

}

/* ==========================================
   Student Growth
========================================== */

function renderStudentChart(data){

    const ctx = document
        .getElementById("studentChart");

    if(!ctx) return;

    if(studentChart){

        studentChart.destroy();

    }

    studentChart = new Chart(ctx,{

        type:"line",

        data:{

            labels:data.map(item=>item.month),

            datasets:[{

                label:"Students",

                data:data.map(item=>item.count),

                borderColor:"#5B5FEF",

                backgroundColor:"rgba(91,95,239,.15)",

                fill:true,

                tension:.4

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    display:true

                }

            }

        }

    });

}

/* ==========================================
   Course Distribution
========================================== */

function renderCourseChart(data){

    const ctx = document
        .getElementById("courseChart");

    if(!ctx) return;

    if(courseChart){

        courseChart.destroy();

    }

    courseChart = new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:data.map(item=>item.name),

            datasets:[{

                data:data.map(item=>item.students),

                backgroundColor:COLORS

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            cutout:"65%"

        }

    });

}

/* ==========================================
   Branch Distribution
========================================== */

function renderBranchChart(data){

    const ctx = document
        .getElementById("branchChart");

    if(!ctx) return;

    if(branchChart){

        branchChart.destroy();

    }

    branchChart = new Chart(ctx,{

        type:"bar",

        data:{

            labels:data.map(item=>item.name),

            datasets:[{

                label:"Students",

                data:data.map(item=>item.students),

                backgroundColor:"#5B5FEF",

                borderRadius:8

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            scales:{

                y:{

                    beginAtZero:true

                }

            }

        }

    });

}

/* ==========================================
   Refresh Charts
========================================== */

export async function refreshCharts(){

    await loadCharts();

}

/* ==========================================
   Destroy
========================================== */

export function destroyCharts(){

    if(studentChart)
        studentChart.destroy();

    if(courseChart)
        courseChart.destroy();

    if(branchChart)
        branchChart.destroy();

}

/* ==========================================
   Default Export
========================================== */

export default{

    loadCharts,

    refreshCharts,

    destroyCharts

};
