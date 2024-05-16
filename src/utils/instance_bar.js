import * as d3 from "d3";

const organization_bar = (data = []) => {
    const bar_node = document.getElementById("right_side_container");
    const svg_node_alive = document.querySelector('#right_side_container>svg');
    // Declare the chart dimensions and margins.
    const width = 950;
    const height = 450;
    const marginTop = 30;
    const marginRight = 0;
    const marginBottom = 30;
    const marginLeft = 40;
    const organizations = data.map(item => item.organization)


    //remove old svg before apend new svg
    if (svg_node_alive !== null) {
        svg_node_alive.remove();
    }

    // Declare the x (horizontal position) scale.
    const x = d3.scaleBand()
        .domain(organizations) // 
        .range([marginLeft, width - marginRight])
        .padding(0.5);

    // Declare the y (vertical position) scale.
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, (d) => d.count)])
        .range([height - marginBottom, marginTop]);

    // Create the SVG container.
    const svg = d3.create("svg")
        .attr("width", "100%")
        .attr("height", height)
        .attr("viewBox", [0, 0, width, height])
        .attr("style", "max-width: 100%; height: auto;");

    // Add a rect for each bar.
    svg.append("g")
        .attr("fill", "#035A2B")
        .selectAll("rect")
        .data(data)
        .join("rect")
        .attr("x", (d) => x(d.organization))
        .attr("y", (d) => y(d.count))
        .attr("height", (d) => y(0) - y(d.count))
        .attr("width", x.bandwidth())
        .attr('rx', 10)  // set radius for bar 
        .on('click', (e, d) => {
            //remove old text
            svg.selectAll('.data-text').remove();
            // add new text 
            svg.append('text')
                .attr('class', 'data-text')
                .attr('x', x(d.organization) + x.bandwidth() / 2)
                .attr('y', y(d.count) - 5)
                .attr('text-anchor', 'middle')
                .text(d.count)
                .attr("fill", "orange")
            // click to change bar color 
            d3.select(e.currentTarget)
                .attr("fill", "orange")
        })
        .on('mouseout', (e, d) => {
            //remove old text
            svg.selectAll('.data-text').remove();
            d3.select(e.currentTarget)
                .attr("fill", "#035A2B")
        });
    
    //create text label for each bar
    svg.selectAll('text.label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('x', d => x(d.organization) + x.bandwidth() / 2)
        .attr('y', d => y(d.count) - 5)
        .attr('text-anchor', 'middle')
        .text(d => d.count)
        .attr('fill', 'black');


    // Add the x-axis and label.
    svg.append("g")
        .attr("transform", `translate(0,${height - marginBottom})`)
        .call(d3.axisBottom(x).tickSizeOuter(0))
        .style("font-size", "20px")
        .style("font-weight", "550")
        .append("text")
        .attr("class", "axis-label")
        .attr("x", width / 2)
        .attr("y", marginBottom - 5)
        .attr("fill", "black")
        ;



    // Add the y-axis and label, and remove the domain line.
    svg.append("g")
        .attr("transform", `translate(${marginLeft + 20},0)`)
        .call(d3.axisLeft(y))
        .style("font-size", "20px")
        .call(g => g.append("text")
            .attr("transform", "rotate(-90)")
            .attr("x", -height / 2)
            .attr("y", -marginLeft )
            .attr("fill", "black")
            .attr("text-anchor", "middle")
            .text("Number of cases"));

    bar_node.append(svg.node())
}
export default organization_bar;