import * as d3 from 'd3';
const draw_line = (data = [], line_node, type) => {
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
        .padding(0.7);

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
        .style("font-size", "20px")
        .style("font-weight", "550")
        .call(d3.axisBottom(x).ticks(width / 80))
        .append("text")
        .attr("class", "axis-label")
        .attr("x", width / 2)
        .attr("y", marginBottom - 15)
        .attr("fill", "currentColor")
        .attr("text-anchor", "middle")


    // add y axios label
    svg.append("g")
        .attr("transform", `translate(${marginLeft+20},0)`)
        .call(d3.axisLeft(y))
        .style("font-size", "20px")
        .style("font-weight", "550")
        .call(g => g.append("text")
            .attr("transform", "rotate(0)")
            .attr("x", 0)
            .attr("y", marginTop)
            .attr("fill", "currentColor")
            .attr("text-anchor", "middle")
            .text("(AUD)")
        )

    // Append a path for the line.
    svg.append("path")
        .attr("fill", "none")
        .attr("stroke", (type === "donation" ? "#EDA10D" : "#286053"))
        .attr("stroke-width", 2)
        .attr("d", line(data));



    // create dot for each data
    svg.selectAll(".dot")
        .data(data)
        .enter().append("circle")
        .attr("class", "dot")
        .attr("cx", d => x(d.organization))
        .attr("cy", d => y(d.count))
        .attr("r", 5)  // set radius number
        .attr("fill", "white")
        .attr("stroke", (type === "donation" ? "#EDA10D" : "#286053"))
        .attr("stroke-width", 3)
        .on('mouseenter', (e, d) => {
            //remove old text
            svg.selectAll('.data-text').remove();

            // set text label
            svg.append('text')
                .attr('class', 'data-text')
                .attr("x", x(d.organization))
                .attr("y", y(d.count) - 10)
                .attr("text-anchor", "middle")
                .text((d.count).toLocaleString())  //use common splict data
                .attr("fill", "balck");
            d3.select(e.currentTarget)
                .attr("fill", (type === "donation" ? "#EDA10D" : "#286053"))
        })
        .on('mouseout', (e, d) => {
            //remove old text
            svg.selectAll('.data-text').remove();
            d3.select(e.currentTarget)
                .attr("fill", "white")
        })
        ;

    line_node.append(svg.node())

}

export default draw_line;