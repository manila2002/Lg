function calculate() {
    let r0 = Number(document.getElementById("CostEquity").value) / 100;
    let rd = Number(document.getElementById("CostCfDebt").value) / 100;
    let equity = Number(document.getElementById("Equity").value);
    let debt = Number(document.getElementById("Debt").value);
    let fcff = Number(document.getElementById("FCFFannual").value);
    let taxRate = Number(document.getElementById("CorporateTaxRate").value) / 100;
    let proposition = document.getElementById("MM Proposition I").value;

    let total = equity + debt;
    let we = total > 0 ? equity / total : 0;
    let wd = total > 0 ? debt / total : 0;
    let de = equity > 0 ? debt / equity : 0;

    let valueUnlevered = r0 > 0 ? fcff / r0 : 0;
    let wacc = r0;
    let re = r0;
    let vl = valueUnlevered;
    let conclusion = "Capital Structure is Irrelevant";

    if (proposition === "MM Proposition II") {
        re = r0 + (de * (r0 - rd));
        wacc = we * re + wd * rd;
        vl = valueUnlevered;
        conclusion = "Cost of Equity increases with leverage";
    } else if (proposition === "MM Proposition II (with tax)") {
        re = r0 + (de * (r0 - rd) * (1 - taxRate));
        wacc = we * re + wd * rd * (1 - taxRate);
        vl = valueUnlevered + (taxRate * debt);
        conclusion = "Firm value increases due to tax shield";
    } else if (proposition === "Static Tradeoff Theory") {
        re = r0 + (de * (r0 - rd) * (1 - taxRate));
        wacc = we * re + wd * rd * (1 - taxRate);
        vl = valueUnlevered + (taxRate * debt);
        conclusion = "Optimal capital structure balances tax shield and bankruptcy cost";
    }

    // Output Section 1
    document.getElementById("we").innerText = (we * 100).toFixed(2) + "%";
    document.getElementById("wd").innerText = (wd * 100).toFixed(2) + "%";
    document.getElementById("de").innerText = de.toFixed(2);
    document.getElementById("value").innerText = valueUnlevered.toFixed(2);
    document.getElementById("wacc").innerText = (r0 * 100).toFixed(2) + "%";

    // Output Section 2
    document.getElementById("rₑ").innerText = (re * 100).toFixed(2) + "%";
    document.getElementById("rₔ").innerText = (rd * 100).toFixed(2) + "%";
    document.getElementById("WACC").innerText = (wacc * 100).toFixed(2) + "%";
    document.getElementById("ValueoftheFirm(Vₗ)").innerText = vl.toFixed(2);
    document.getElementById("PropositionConclusion").innerText = conclusion;
}