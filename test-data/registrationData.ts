import ExcelJS from 'exceljs';
import { resolve } from 'node:path';

export type RegistrationTestData = {
    testCaseId: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

export async function getRegistrationTestData(
    testCaseId: string
): Promise<RegistrationTestData> {
    const workbook = new ExcelJS.Workbook();
    const filePath = resolve(process.cwd(), 'test-data', 'registration-data.xlsx');

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('RegistrationData');
    if (!worksheet) {
        throw new Error('RegistrationData worksheet was not found');
    }

    const headers = new Map<string, number>();
    worksheet.getRow(1).eachCell((cell, columnNumber) => {
        headers.set(String(cell.value).trim(), columnNumber);
    });

    const requiredHeaders = [
        'TestCaseId',
        'FirstName',
        'LastName',
        'Email',
        'Password',
    ];
    for (const header of requiredHeaders) {
        if (!headers.has(header)) {
            throw new Error(`Missing required Excel column: ${header}`);
        }
    }

    for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber += 1) {
        const row = worksheet.getRow(rowNumber);
        const rowTestCaseId = row.getCell(headers.get('TestCaseId') ?? 1).text.trim();

        if (rowTestCaseId !== testCaseId) {
            continue;
        }

        const email = row.getCell(headers.get('Email') ?? 4).text
            .replace('{timestamp}', String(Date.now()));

        return {
            testCaseId: rowTestCaseId,
            firstName: row.getCell(headers.get('FirstName') ?? 2).text,
            lastName: row.getCell(headers.get('LastName') ?? 3).text,
            email,
            password: row.getCell(headers.get('Password') ?? 5).text,
        };
    }

    throw new Error(`No test data found for ${testCaseId}`);
}
