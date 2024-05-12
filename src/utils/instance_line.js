import * as d3 from 'd3';
const draw_line = (data = [], line_node, type) => {
    console.log(data)
    let svg_node_alive = line_node.querySelector('svg')
    if (svg_node_alive !== null) {
        svg_node_alive.remove();
    }

    // Declare the chart dimensions and margins.
    const width = 900;
    const height = 500;
    const marginTop = 50;
    const marginRight = 30;
    const marginBottom = 50;
    const marginLeft = 80;
    const organizations = data.map(item => item.organization)

    // Declare the x (horizontal position) scale.
    const x = d3.scalePoint()
        .domain(organizations)
        .range([marginLeft, width - marginRight])
        .padding(0.5);

    // Declare the y (vertical position) scale.
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, (d) => d.count)])
        .range([height - marginBottom, marginTop]);

    // Declare the line generator.
    const line = d3.line()
        .x(d => x(d.organization) + x.bandwidth() / 2)
        .y(d => y(d.count));

    // Create the SVG container.
    const svg = d3.create("svg")
        .attr("width", "100%")
        .attr("height", height)
        .attr("viewBox", [0, 0, width, height])
        .attr("style", "max-width: 100%; height: auto; height: intrinsic;");

    // Add the x-axis.
    svg.append("g")
        .attr("transform", `translate(0,${height - marginBottom})`)
        .call(d3.axisBottom(x).ticks(width / 80))
        .append("text")
        .attr("class", "axis-label")
        .attr("x", width / 2)
        .attr("y", marginBottom - 15)
        .attr("fill", "currentColor")
        .attr("text-anchor", "middle")
        .text("Organizations");;

    // add y axios label
    svg.append("g")
        .attr("transform", `translate(${marginLeft},0)`)
        .call(d3.axisLeft(y))
        .call(g => g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", -marginLeft + 20)
        .attr("fill", "currentColor")
        .attr("text-anchor", "middle")
        .text("Count"));

    // Append a path for the line.
    svg.append("path")
        .attr("fill", "none")
        .attr("stroke", (type === "donation" ? "#EDA10D" : "#16DBCC"))
        .attr("stroke-width", 2)
        .attr("d", line(data));

    // set text label
    svg.selectAll(".text")
        .data(data)
        .enter().append("text")
        .attr("x", d => x(d.organization))
        .attr("y", d => y(d.count) - 10)
        .attr("text-anchor", "middle")
        .text(d => d.count)
        .attr("fill", "balck");

    if (type === "donation") {
        // create dot for each data
        svg.selectAll(".dot")
            .data(data)
            .enter().append("circle")
            .attr("class", "dot")
            .attr("cx", d => x(d.organization))
            .attr("cy", d => y(d.count))
            .attr("r", 10)  // set radius number
            .attr("fill", "white")
            .attr("stroke", "#EDA10D")
            .attr("stroke-width", 3);
    }

    line_node.append(svg.node())

}

export default draw_line;