import * as d3 from 'd3';
import * as React from 'react';

const AreaChart = (props) => {
  const d3Container = React.useRef<any>(null);
  const [containerWidth, setContainerWidth] = React.useState(0);
  const uid = React.useId().replace(/[^\w-]/g, '');

  const drawChart = (width) => {
    if (!d3Container.current || !props.data || width <= 0) {
      return;
    }

    const svg = d3.select(d3Container.current);
    svg.selectAll('*').remove();

    const margin = { top: 8, right: 0, bottom: 48, left: 32 };
    const height = +svg.attr('height') - margin.top - margin.bottom;
    const drawWidth = width - margin.left - margin.right;

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    const xScale = d3
      .scaleTime()
      .domain(d3.extent(props.data, (d) => new Date(d.date)))
      .range([0, drawWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(props.data, (d) => d.value)])
      .range([height, 0]);

    const gradientId = `${uid}-line-gradient`;
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient').attr('id', gradientId).attr('gradientUnits', 'userSpaceOnUse').attr('x1', 0).attr('y1', height).attr('x2', 0).attr('y2', 0);

    gradient.append('stop').attr('offset', '60%').attr('stop-color', 'var(--theme-graph-positive-subdued)');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', 'var(--theme-graph-positive)');

    const xAxisTicks = 6;
    const yAxisTicks = 3;

    g.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(xScale).ticks(xAxisTicks)).select('.domain').style('stroke', 'var(--theme-border)');
    g.append('g').call(d3.axisLeft(yScale).ticks(yAxisTicks)).select('.domain').style('stroke', 'var(--theme-border)');

    g.append('path')
      .datum(props.data)
      .attr('fill', 'none')
      .attr('stroke', 'var(--theme-graph-positive)')
      .attr('stroke-width', 1)
      .attr(
        'd',
        d3
          .line()
          .x((d) => xScale(new Date(d.date)))
          .y((d) => yScale(d.value))
      );

    const area = d3
      .area()
      .x((d) => xScale(new Date(d.date)))
      .y0(height)
      .y1((d) => yScale(d.value));

    g.append('path').datum(props.data).attr('fill', `url(#${gradientId})`).attr('d', area);

    const yGrid = d3.axisLeft(yScale).ticks(yAxisTicks).tickSize(-drawWidth).tickFormat('');

    g.append('g').call(yGrid).select('.domain').remove();

    g.selectAll('.tick line').style('stroke', 'var(--theme-border)').style('stroke-opacity', 0.4).style('shape-rendering', 'crispEdges');

    g.selectAll('.tick text').style('fill', 'var(--theme-border)').style('text-transform', 'uppercase').style('user-select', 'none').style('font-size', 'var(--type-scale-fixed-small)');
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

  return <svg width="100%" height="188" ref={d3Container} style={props.style} />;
};

export default AreaChart;
