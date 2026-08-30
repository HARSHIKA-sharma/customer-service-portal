import React from "react";

import { useEffect, useState } from 'react';
import Products from './Products';
import Navigation from './Navigation';
import Footer from './Footer';
import Spinner from './Spinner';
import { connect } from 'react-redux';
import { getPurchasedProductList } from '../actions/action';
import { getProductList } from '../reducers/index';

function PurchasedItems(props) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.body.style.backgroundImage = "none";
        props.getProductList();
    }, [])

    useEffect(() => {
        let items = props.productList.map((item, index) => {
            return <div key={index} className="col col-md-4 col-lg-4" style={{ marginBottom: "20px" }}>
                <Products {...item} />
            </div>
        })
        setItems(items);
        setLoading(false);
    }, [props.productList])

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: "30px" }}>
                <div className="row">
                    {loading ? <Spinner /> : items}
                </div>
            </div>
            <Footer />
        </>
    );
}

const mapStateToProps = (state) => {
    return {
        productList: getProductList(state)
    }
};

const mapDispatchToProps = (dispatch) => {
    return {
        getProductList: () => dispatch(getPurchasedProductList())
    }
};

export default connect(mapStateToProps, mapDispatchToProps)(PurchasedItems);