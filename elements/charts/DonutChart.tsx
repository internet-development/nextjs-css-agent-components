import * as d3 from 'd3';
import * as React from 'react';

const DonutChart = (props) => {
  const d3Container = React.useRef<any>(null);
  const [containerWidth, setContainerWidth] = React.useState(0);

  const drawChart = (width) => {
    if (!d3Container.current || !props.data || width <= 0) return;

    const svg = d3.select(d3Container.current);
    svg.selectAll('*').remove(); // Clear the SVG content before drawing

    const radius = Math.min(width, 400) / 2; // Assuming a fixed height of 400 for simplicity
    const donutWidth = 75; // Width of the donut ring

    const arc = d3
      .arc()
      .innerRadius(radius - donutWidth)
      .outerRadius(radius);

    const pie = d3
      .pie()
      .value((d) => d.value)
      .sort(null);

    const arcs = pie(props.data);

    svg
      .append('g')
      .attr('transform', `translate(${width / 2}, 200)`) // Center the donut chart
      .selectAll('path')
      .data(arcs)
      .enter()
      .append('path')
      .attr('d', arc)
      .attr('fill', (d) => d.data.color);

    // Labels sit at the centroid of each slice
    svg
      .append('g')
      .attr('transform', `translate(${width / 2}, 200)`)
      .selectAll('text')
      .data(arcs)
      .enter()
      .append('text')
      .attr('transform', (d) => `translate(${arc.centroid(d)})`)
      .attr('dy', '0.35em')
      .text((d) => d.data.value)
      .style('text-anchor', 'middle')
      .style('font-size', 'var(--type-scale-fixed-tiny)');
  };

  React.useEffect(() => {
    const handleResize = () => {
      if (d3Container.current) {
        setContainerWidth(d3Container.current.clientWidth);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    drawChart(containerWidth);
  }, [containerWidth, props.data]);

  return <svg width="100%" height="400" ref={d3Container} style={props.style} />;
};

export default DonutChart;
