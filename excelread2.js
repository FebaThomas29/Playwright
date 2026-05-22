const XLSX =require('xlsx')       
function getdata(sheetname,row,column){                            //to specify the location
    const workbook=XLSX.readFile('TestData/Untitled spreadsheet.xlsx')    // for path
    const worksheet = workbook.Sheets[sheetname]                  // fetching sheet name
    const cellvalue=XLSX.utils.encode_cell({               //encode_cell -- for fetching all datas inclusing rows and columns
        r:row-1,
        c:column-1
    })
    const data=worksheet[cellvalue]                        // all details are assigninged to data variable
    return data ? data.v : undefined               // condition added for returning cellvalue  or undefined... '.v' sed for fetching data 

}  
module.exports={getdata}