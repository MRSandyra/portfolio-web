export const sceneModes = [
  { name:'PanganWatch', slug:'panganwatch', caption:'From public sources to tested, traceable data.', positions:[205,125,205,125], stages:[
    {name:'Sources',detail:'WFP food prices, Open-Meteo weather, and BPS statistics enter through named public sources.'},
    {name:'Raw records',detail:'MongoDB preserves the received payload and its lineage before downstream transformation.'},
    {name:'Quality gates',detail:'Pydantic contracts and dbt tests expose broken assumptions before figures reach the marts.'},
    {name:'Data marts',detail:'Reconciled region codes and tested models support inspectable Tableau views.'},
  ]},
  { name:'NusaLens', slug:'nusalens', caption:'From a question to an answer with inspectable evidence.', positions:[145,220,135,210], stages:[
    {name:'Question',detail:'An Indonesian question enters a router that separates structured data requests from document retrieval.'},
    {name:'Retrieval',detail:'SQL and document retrieval provide the source material needed to answer the question.'},
    {name:'Evidence gate',detail:'The system checks support before synthesis. Missing evidence can lead to a partial answer or abstention.'},
    {name:'Answer',detail:'The response exposes citations and SQL where available so its evidence can be inspected.'},
  ]},
  { name:'FulfillIQ', slug:'fulfilliq', caption:'From order records to independently reconciled metrics.', positions:[210,135,205,135], stages:[
    {name:'Orders',detail:'Historical Olist order records provide the source. These are not live customer transactions.'},
    {name:'Order model',detail:'Items are reduced to one analytical order, keeping checkout facts separate from future outcomes.'},
    {name:'Reconciliation',detail:'The AWS pipeline is checked against an independent DuckDB reference using the same definitions.'},
    {name:'Metrics',detail:'Delivery metrics use an explicit eligible-order denominator; missing dates do not become on-time deliveries.'},
  ]},
];
