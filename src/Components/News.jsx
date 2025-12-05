import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropsTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";


export class News extends Component {
    static defaultProps={
   country: 'in',
   pageSize: 8,
   category: 'general',
    }

    static PropsTypes={
        country: PropsTypes.string,
        pageSize: PropsTypes.number,
        category: PropsTypes.string
    }

     capitalizeFirstLetter= (string)=> {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

    constructor(props){
        super(props);
        this.state={
    articles: [],
    loading: false,
       page:1,
       totalResults: 0,
        }

        document.title=`${this.capitalizeFirstLetter(this.props.category)} - News Headline`;
    }
    async updateNews(){
        this.props.setProgress(10);
        
        const url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.props.page}$&pageSize=${this.props.pageSize}`;
        this.setState({loading: true})
        let data =await fetch(url);
        let parsedData = await data.json()
        this.props.setProgress(30);
        console.log(parsedData);
       this.setState({
           articles: parsedData.articles,
           totalResults: parsedData.totalResults,
           loading: false
        })
        this.props.setProgress(100);
    }

    async componentDidMount(){
        this.updateNews();
    }


    fetchMoreData = async() => {
      
       const url =`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.props.page + 1}&pageSize=${this.props.pageSize}`;
       this.setState({page: this.state.page + 1})
       this.setState({loading: true})
       let data =await fetch(url);
        let parsedData = await data.json()
       this.setState({
           articles: this.state.articles.concat(parsedData.articles),
           totalResults: parsedData.totalResults,
           loading: false
          
        })
      };

    render() {
        return (
            <div className="container my-3">
                <h2 className='text-center' style={{marginTop: '90px'}}>News Live - Top {this.capitalizeFirstLetter(this.props.category)} Headline</h2>
               {this.state.loading && <Spinner/>}

                        <InfiniteScroll
                    dataLength={this.state.articles.length}
                    next={this.fetchMoreData}
                    hasMore={this.state.articles.length !==this.totalResults}
                    loader={<Spinner/>}
                   >
                <div className="container my-3">
                <div className="row text-center">
                {this.state.articles.map((element)=>{
                    return <div className="col-sm-4" key={element.url} >
                    <NewsItem  title={element.title?element.title.slice(0, 45):""} description={element.description?element.description.slice(0, 90):""} imageurl={element.urlToImage} url={element.url} author={element.author} publishedAt={element.publishedAt}
                    source={element.source.name}/>
                    </div>
                })}
                   
                </div>
                </div>
                </InfiniteScroll>
               
               
            </div>
        )
    }
}

export default News
