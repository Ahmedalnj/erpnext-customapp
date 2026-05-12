import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("G:/local_frappe/frappe_docker/outputs/driver_import_template");
await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();
const dataSheet = workbook.worksheets.add("Driver_test");
const guideSheet = workbook.worksheets.add("Instructions");

dataSheet.showGridLines = false;
guideSheet.showGridLines = false;

const headers = [
	"first_name",
	"last_name",
	"cuntry",
	"gender",
	"phone_num",
	"license_num",
	"photo",
	"full_name",
];

const rows = [
	["Ahmed", "Ali", "Libya", "Male", "+218911234567", "DRV-0001", "", "Ahmed Ali"],
	["Sara", "Omar", "Libya", "Female", "+218922345678", "DRV-0002", "", "Sara Omar"],
	["Mohamed", "Hassan", "Egypt", "Male", "+201001234567", "DRV-0003", "", "Mohamed Hassan"],
	["Fatima", "Salem", "Tunisia", "Female", "+21620123456", "DRV-0004", "", "Fatima Salem"],
	["Yousef", "Nasser", "Libya", "Male", "+218913456789", "DRV-0005", "", "Yousef Nasser"],
];

dataSheet.getRange("A1:H1").values = [headers];
dataSheet.getRange("A2:H6").values = rows;

const headerRange = dataSheet.getRange("A1:H1");
headerRange.format = {
	fill: "#1F4E79",
	font: { bold: true, color: "#FFFFFF" },
	horizontalAlignment: "center",
	verticalAlignment: "center",
};

dataSheet.getRange("A1:H6").format = {
	borders: {
		top: { style: "continuous", color: "#D9E2F3" },
		bottom: { style: "continuous", color: "#D9E2F3" },
		left: { style: "continuous", color: "#D9E2F3" },
		right: { style: "continuous", color: "#D9E2F3" },
		insideHorizontal: { style: "continuous", color: "#EAF0F7" },
		insideVertical: { style: "continuous", color: "#EAF0F7" },
	},
	verticalAlignment: "center",
};

dataSheet.getRange("A:H").format.numberFormat = "@";
dataSheet.getRange("A:A").format.columnWidthPx = 125;
dataSheet.getRange("B:B").format.columnWidthPx = 125;
dataSheet.getRange("C:C").format.columnWidthPx = 110;
dataSheet.getRange("D:D").format.columnWidthPx = 95;
dataSheet.getRange("E:E").format.columnWidthPx = 145;
dataSheet.getRange("F:F").format.columnWidthPx = 135;
dataSheet.getRange("G:G").format.columnWidthPx = 190;
dataSheet.getRange("H:H").format.columnWidthPx = 150;
dataSheet.getRange("A1:H1").format.rowHeightPx = 28;
dataSheet.freezePanes.freezeRows(1);

dataSheet.tables.add("A1:H6", true, "DriverTestImport");
dataSheet.getRange("D2:D200").dataValidation = {
	rule: { type: "list", values: ["Male", "Female"] },
};

guideSheet.getRange("A1:D1").merge();
guideSheet.getRange("A1").values = [["Driver_test Import Template"]];
guideSheet.getRange("A1").format = {
	fill: "#1F4E79",
	font: { bold: true, color: "#FFFFFF", size: 14 },
	horizontalAlignment: "center",
	verticalAlignment: "center",
};
guideSheet.getRange("A1").format.rowHeightPx = 32;

guideSheet.getRange("A3:D11").values = [
	["Field", "Required", "Example", "Notes"],
	["first_name", "Yes", "Ahmed", "Required by DocType"],
	["last_name", "Yes", "Ali", "Required by DocType"],
	["cuntry", "No", "Libya", "Field name is spelled cuntry in the DocType"],
	["gender", "No", "Male", "Use Male or Female"],
	["phone_num", "Yes", "+218911234567", "Required by DocType"],
	["license_num", "Yes", "DRV-0001", "Required by DocType"],
	["photo", "No", "/files/driver.png", "Leave blank unless the file already exists in Frappe"],
	["full_name", "No", "Ahmed Ali", "Read-only in the form, but included because it is the title field"],
];

guideSheet.getRange("A3:D3").format = {
	fill: "#EAF0F7",
	font: { bold: true, color: "#1F2937" },
	horizontalAlignment: "center",
};
guideSheet.getRange("A3:D11").format = {
	borders: {
		top: { style: "continuous", color: "#D9E2F3" },
		bottom: { style: "continuous", color: "#D9E2F3" },
		left: { style: "continuous", color: "#D9E2F3" },
		right: { style: "continuous", color: "#D9E2F3" },
		insideHorizontal: { style: "continuous", color: "#EAF0F7" },
		insideVertical: { style: "continuous", color: "#EAF0F7" },
	},
	verticalAlignment: "center",
	wrapText: true,
};
guideSheet.getRange("A:A").format.columnWidthPx = 130;
guideSheet.getRange("B:B").format.columnWidthPx = 90;
guideSheet.getRange("C:C").format.columnWidthPx = 150;
guideSheet.getRange("D:D").format.columnWidthPx = 310;
guideSheet.freezePanes.freezeRows(3);

await workbook.inspect({
	kind: "table",
	range: "Driver_test!A1:H6",
	include: "values",
	tableMaxRows: 10,
	tableMaxCols: 10,
});

await workbook.render({ sheetName: "Driver_test", autoCrop: "all", scale: 1, format: "png" });
await workbook.render({ sheetName: "Instructions", autoCrop: "all", scale: 1, format: "png" });

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(path.join(outputDir, "driver_test_import_template.xlsx"));
